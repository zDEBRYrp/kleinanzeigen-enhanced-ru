// image-previewer.js
class ImagePreviewer {
    static DEFAULTS = {
        preloaded: [],
        label: 'Bilder hierher ziehen oder klicken',
        hint: 'PNG, JPG, GIF, SVG, HEIC, HEIF, AVIF bis zu 5MB',
        extensions: ['.jpg', '.jpeg', '.png', '.gif', '.svg', '.heic', '.heif', '.avif'],
        mimes: ['image/jpeg', 'image/png', 'image/gif', 'image/svg+xml', 'image/heic', 'image/heif', 'image/avif'],
        maxSize: 5 * 1024 * 1024,
        maxFiles: undefined,
        processingDelay: 30,
        loadingClass: 'is-loading',
        dragOverFileClass: 'drag-over-file',
        hasFilesClass: 'has-files',
        isEmptyClass: 'is-empty',
        imageUploadedClass: 'uploaded-image',
        deleteButtonClass: 'delete-image',
        rotateButtonClass: 'rotate-image', // NEU: CSS-Klasse für Rotations-Button

        thumbnailTargetWidth: 150,
        thumbnailTargetHeight: 150,
        thumbnailQuality: 0.85,
        thumbnailType: 'image/jpeg',
        
        maxImageDimension: undefined, // NEU: Maximale Kantenlänge für Bilder (undefined = keine Begrenzung)

        onFileAdded: (file, previewElement) => { },
        onFileRemoved: (fileData, previewElement) => { },
        onFilesCleared: () => { },
        onFilesChanged: (files) => { },
        onImageRotated: (fileData, previewElement) => { } // NEU: Callback für Rotation
    };

    constructor(selector, options = {}) {
        this.element = document.querySelector(selector);
        if (!this.element) {
            console.error(`ImagePreviewer: Element mit Selector "${selector}" nicht gefunden.`);
            return;
        }

        this.options = { ...ImagePreviewer.DEFAULTS, ...options };
        if (this.options.thumbnailType !== 'image/png' && this.options.thumbnailType !== 'image/jpeg') {
            console.warn(`ImagePreviewer: Ungültiger thumbnailType "${this.options.thumbnailType}". Fallback auf image/jpeg.`);
            this.options.thumbnailType = 'image/jpeg';
        }

        this.filesData = [];
        this._isProcessing = false;
        this.sortableInstance = null;
        this._rafId = null;
        this._initialHasFiles = undefined;

        this._init();
    }

    _init() {
        this.element.classList.add('image-previewer');
        this._createDOM();
        this._attachEventListeners();
        this._initSortable();
        this._loadPreloadedImages();
    }

    _createDOM() {
        this.inputField = document.createElement('input');
        this.inputField.type = 'file';
        this.inputField.accept = this.options.extensions.join(',');
        this.inputField.multiple = true;
        this.inputField.style.display = 'none';
        this.inputField.id = `image-previewer-input-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
        this.uploadTextContainer = document.createElement('div');
        this.uploadTextContainer.classList.add('upload-text-container');
        this.uploadTextPrimary = document.createElement('div');
        this.uploadTextPrimary.classList.add('upload-text', 'upload-text-primary');
        this.uploadTextPrimary.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z"/></svg>
            <span>${this.options.label}</span>
            ${this.options.hint ? `<span class="upload-hint">${this.options.hint}</span>` : ''}
        `;
        this.uploadTextContainer.appendChild(this.uploadTextPrimary);
        this.uploadTextEmptyPlaceholder = document.createElement('div');
        this.uploadTextEmptyPlaceholder.classList.add('upload-text', 'empty-placeholder');
        this.uploadTextEmptyPlaceholder.innerHTML = `
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z"/></svg>
            <span>Keine Bilder ausgewählt.</span>
            ${this.options.hint ? `<span class="upload-hint">${this.options.hint}</span>` : ''}
        `;
        this.uploadTextContainer.appendChild(this.uploadTextEmptyPlaceholder);
        this.uploadedFilesDiv = document.createElement('div');
        this.uploadedFilesDiv.classList.add('uploaded-files-container');
        this.element.appendChild(this.inputField);
        this.element.appendChild(this.uploadTextContainer);
        this.element.appendChild(this.uploadedFilesDiv);
    }

    _attachEventListeners() {
        this.element.addEventListener('click', (e) => {
            // Verhindern, dass Klick auf Löschbutton den Dialog öffnet
            if (e.target.closest(`.${this.options.deleteButtonClass}`)) {
                return;
            }

            // NEU: Verhindern, dass Klick auf Rotations-Button den Dialog öffnet
            if (e.target.closest(`.${this.options.rotateButtonClass}`)) {
                return;
            }

            // Verhindern, dass Klick auf ein Thumbnail den Dialog öffnet
            if (e.target.closest(`.${this.options.imageUploadedClass}`)) {
                return;
            }

            // Verhindern, dass Klick auf ein Element mit SortableJS Handle den Dialog öffnet (falls Handle genutzt wird)
            if (this.sortableInstance && this.sortableInstance.options.handle && e.target.closest(this.sortableInstance.options.handle)) {
                return;
            }

            // Nur den Dateidialog öffnen, wenn nicht gerade Bilder verarbeitet werden
            if (!this._isProcessing) {
                this.inputField.click();
            }
        });

        this._boundHandleFileSelect = this._handleFileSelect.bind(this);
        this._boundHandleFileDragOver = this._handleFileDragOver.bind(this);
        this._boundHandleFileDragLeave = this._handleFileDragLeave.bind(this);
        this._boundHandleFileDrop = this._handleFileDrop.bind(this);

        this.inputField.addEventListener('change', this._boundHandleFileSelect);
        this.element.addEventListener('dragover', this._boundHandleFileDragOver);
        this.element.addEventListener('dragleave', this._boundHandleFileDragLeave);
        this.element.addEventListener('drop', this._boundHandleFileDrop);
    }

    _initSortable() {
        if (typeof Sortable === 'undefined') {
            console.warn("SortableJS ist nicht geladen. Drag & Drop für Bildreihenfolge ist deaktiviert.");
            return;
        }
        if (this.sortableInstance) {
            this.sortableInstance.destroy();
        }
        this.sortableInstance = new Sortable(this.uploadedFilesDiv, {
            animation: 150,
            draggable: `.${this.options.imageUploadedClass}`,
            ghostClass: `${this.options.imageUploadedClass}-ghost`,
            chosenClass: `${this.options.imageUploadedClass}-chosen`,
            dragClass: `${this.options.imageUploadedClass}-drag`,
            filter: `.${this.options.deleteButtonClass}, .${this.options.rotateButtonClass}`, // NEU: Auch Rotations-Button ausschließen
            preventOnFilter: true,
            onEnd: (evt) => {
                if (evt.oldIndex === evt.newIndex) {
                    return;
                }
                const movedItemData = this.filesData.splice(evt.oldIndex, 1)[0];
                this.filesData.splice(evt.newIndex, 0, movedItemData);

                this._requestUpdate(() => {
                    this.options.onFilesChanged(this.getFiles());
                });
            }
        });
    }

    async _loadPreloadedImages() {
        if (!this.options.preloaded || this.options.preloaded.length === 0) {
            this._requestUpdate(() => this._updateUIState());
            return;
        }
        this.element.classList.add(this.options.loadingClass);
        this._isProcessing = true;
        const preloadedBatch = [...this.options.preloaded];
        const fragment = document.createDocumentFragment();

        const processNext = async () => {
            if (preloadedBatch.length === 0) {
                if (fragment.childNodes.length > 0) {
                    this.uploadedFilesDiv.appendChild(fragment);
                }
                this.element.classList.remove(this.options.loadingClass);
                this._isProcessing = false;
                this._requestUpdate(() => {
                    this._updateUIState();
                    this.options.onFilesChanged(this.getFiles());
                });
                return;
            }
            const item = preloadedBatch.shift();
            const fileData = {
                id: item.id || `preloaded-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
                src: item.src,
                originalSrc: item.src,
                name: item.name || item.src.substring(item.src.lastIndexOf('/') + 1) || 'Preloaded Image',
                isPreloaded: true,
                rotation: 0 // NEU: Rotation für preloaded Images
            };
            const previewElement = this._createImagePreviewDOM(fileData);
            fileData.element = previewElement;
            this.filesData.push(fileData);
            fragment.appendChild(previewElement);
            this.options.onFileAdded(null, previewElement);

            setTimeout(processNext, this.options.processingDelay);
        };
        await processNext();
    }

    _handleFileSelect(event) {
        const files = event.target.files;
        if (files && files.length > 0) {
            this._addFiles(Array.from(files));
        }
        this.inputField.value = '';
    }

    _handleFileDragOver(event) {
        event.preventDefault();
        event.stopPropagation();
        if (!this._isProcessing && (!this.sortableInstance || !this.sortableInstance.dragging)) {
            this.element.classList.add(this.options.dragOverFileClass);
        }
    }

    _handleFileDragLeave(event) {
        event.preventDefault();
        event.stopPropagation();
        if (!this.element.contains(event.relatedTarget) || event.relatedTarget === null) {
            this.element.classList.remove(this.options.dragOverFileClass);
        }
    }

    _handleFileDrop(event) {
        event.preventDefault();
        event.stopPropagation();
        this.element.classList.remove(this.options.dragOverFileClass);
        if (this._isProcessing || (this.sortableInstance && this.sortableInstance.dragging)) return;

        const files = event.dataTransfer.files;
        if (files && files.length > 0) {
            this._addFiles(Array.from(files));
        }
    }

    async _addFiles(files) {
        if (this._isProcessing) return;
        this._isProcessing = true;
        this.element.classList.add(this.options.loadingClass);

        let filesToProcess = files.filter(file => this._validateFile(file));

        if (this.options.maxFiles !== undefined) {
            const canAddCount = this.options.maxFiles - this.filesData.length;
            if (filesToProcess.length > canAddCount) {
                alert(`Limit von ${this.options.maxFiles} Dateien erreicht.`, 'warning');
                filesToProcess.splice(canAddCount);
            }
        }

        if (filesToProcess.length === 0) {
            this._isProcessing = false;
            this.element.classList.remove(this.options.loadingClass);
            return;
        }

        const fragment = document.createDocumentFragment();
        const MAX_PARALLEL_UPLOADS = 3;
        let activeUploads = 0;
        let processedCount = 0;
        const totalFiles = filesToProcess.length;

        const processFile = async (file) => {
            try {
                const result = await this._createThumbnailFromFile(file);
                
                // Handle result based on whether it contains a converted file
                let thumbnailDataUrl, actualFile;
                if (typeof result === 'object' && result.convertedFile) {
                    // HEIC/HEIF was converted
                    thumbnailDataUrl = result.dataUrl;
                    actualFile = result.convertedFile; // Use the converted file
                } else {
                    // Normal image
                    thumbnailDataUrl = result;
                    actualFile = file; // Use original file
                }
                
                const fileData = {
                    file: actualFile, // This is now either the original or converted file
                    src: thumbnailDataUrl,
                    id: `file-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
                    name: actualFile.name, // Use the actual file's name (may be IMG_1234.jpg instead of IMG_1234.heic)
                    isPreloaded: false,
                    rotation: 0, // NEU: Initial keine Rotation
                    wasConverted: actualFile !== file // Track if file was converted
                };
                const previewElement = this._createImagePreviewDOM(fileData);
                fileData.element = previewElement;
                this.filesData.push(fileData);
                this.uploadedFilesDiv.appendChild(previewElement);
                this.options.onFileAdded(actualFile, previewElement);
            } catch (error) {
                console.error("Fehler beim Lesen oder Erstellen des Thumbnails für Datei:", file.name, error);
                const errorPreview = this._createErrorPreviewDOM(file.name, "Thumbnail Fehler");
                this.uploadedFilesDiv.appendChild(errorPreview);
                setTimeout(() => errorPreview.remove(), 3000);
            }
            
            activeUploads--;
            processedCount++;
            
            // Check if all files are processed
            if (processedCount === totalFiles) {
                this._isProcessing = false;
                this.element.classList.remove(this.options.loadingClass);
                this._requestUpdate(() => {
                    this._updateUIState();
                    this.options.onFilesChanged(this.getFiles());
                });
            }
        };

        // Process files with parallel limit
        const processQueue = async () => {
            while (filesToProcess.length > 0 && activeUploads < MAX_PARALLEL_UPLOADS) {
                const file = filesToProcess.shift();
                activeUploads++;
                processFile(file); // Don't await here to allow parallel processing
            }
            
            // If there are more files to process, wait a bit and check again
            if (filesToProcess.length > 0) {
                setTimeout(processQueue, 50);
            }
        };

        await processQueue();
    }

    _validateFile(file) {
        if (file.type === 'image/svg+xml') {
            if (this.options.maxSize && file.size > this.options.maxSize) {
                alert(`SVG Datei "${file.name}" ist zu groß (max. ${this.options.maxSize / 1024 / 1024} MB).`);
                return false;
            }
            return true;
        }
        const extension = `.${file.name.split('.').pop().toLowerCase()}`;
        
        // Special handling for HEIC/HEIF/AVIF files which might not have proper MIME types
        const needsConversion = ['.heic', '.heif', '.avif'].includes(extension);
        
        if (!this.options.extensions.includes(extension) && !this.options.mimes.includes(file.type) && !needsConversion) {
            alert(`Datei "${file.name}": Ungültiger Dateityp. Erlaubt: ${this.options.extensions.join(', ')}`);
            return false;
        }
        if (this.options.maxSize && file.size > this.options.maxSize) {
            alert(`Datei "${file.name}" ist zu groß (max. ${this.options.maxSize / 1024 / 1024} MB).`);
            return false;
        }
        return true;
    }

    _resizeImageIfNeeded(img, maxDimension) {
        if (!maxDimension || (img.width <= maxDimension && img.height <= maxDimension)) {
            return null; // No resize needed
        }

        const scale = maxDimension / Math.max(img.width, img.height);
        const newWidth = Math.round(img.width * scale);
        const newHeight = Math.round(img.height * scale);

        const canvas = document.createElement('canvas');
        canvas.width = newWidth;
        canvas.height = newHeight;
        
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, newWidth, newHeight);
        
        return canvas;
    }

    _createThumbnailFromFile(file) {
        return new Promise((resolve, reject) => {
            if (file.type === 'image/svg+xml') {
                const reader = new FileReader();
                reader.onload = (e) => resolve(e.target.result);
                reader.onerror = (err) => reject(err);
                reader.readAsDataURL(file);
                return;
            }

            // Check if file needs server-side conversion
            const extension = `.${file.name.split('.').pop().toLowerCase()}`;
            if (['.heic', '.heif', '.avif'].includes(extension)) {
                this._convertImageOnServer(file)
                    .then(convertedFile => {
                        // Now treat the converted file like any other image file
                        const reader = new FileReader();
                        reader.onload = (event) => {
                            const img = new Image();
                            img.onload = () => {
                                const canvas = document.createElement('canvas');
                                const ctx = canvas.getContext('2d');

                                const targetWidth = this.options.thumbnailTargetWidth;
                                const targetHeight = this.options.thumbnailTargetHeight;

                                canvas.width = targetWidth;
                                canvas.height = targetHeight;

                                let drawWidth = img.width;
                                let drawHeight = img.height;
                                const imgAspectRatio = img.width / img.height;
                                const canvasAspectRatio = targetWidth / targetHeight;

                                if (imgAspectRatio > canvasAspectRatio) {
                                    drawWidth = targetWidth;
                                    drawHeight = targetWidth / imgAspectRatio;
                                } else {
                                    drawHeight = targetHeight;
                                    drawWidth = targetHeight * imgAspectRatio;
                                }

                                const offsetX = (targetWidth - drawWidth) / 2;
                                const offsetY = (targetHeight - drawHeight) / 2;

                                if (this.options.thumbnailType === 'image/jpeg') {
                                    ctx.fillStyle = '#FFFFFF';
                                    ctx.fillRect(0, 0, targetWidth, targetHeight);
                                }

                                ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

                                try {
                                    const thumbnailDataUrl = canvas.toDataURL(this.options.thumbnailType, this.options.thumbnailQuality);
                                    
                                    // Check if we need to resize the full image
                                    if (this.options.maxImageDimension) {
                                        const resizedCanvas = this._resizeImageIfNeeded(img, this.options.maxImageDimension);
                                        if (resizedCanvas) {
                                            // Create a new resized file
                                            resizedCanvas.toBlob((blob) => {
                                                const resizedFile = new File([blob], convertedFile.name, {
                                                    type: convertedFile.type,
                                                    lastModified: Date.now()
                                                });
                                                resolve({ dataUrl: thumbnailDataUrl, convertedFile: resizedFile });
                                            }, convertedFile.type, 0.9);
                                            return;
                                        }
                                    }
                                    
                                    // No resize needed, return original converted file
                                    resolve({ dataUrl: thumbnailDataUrl, convertedFile });
                                } catch (e) {
                                    console.warn("Canvas toDataURL fehlgeschlagen, versuche PNG Fallback:", e);
                                    try {
                                        const pngDataUrl = canvas.toDataURL('image/png');
                                        resolve({ dataUrl: pngDataUrl, convertedFile });
                                    } catch (pngError) {
                                        reject(new Error(`Konnte Thumbnail nicht erstellen: ${pngError.message}`));
                                    }
                                }
                            };
                            img.onerror = (err) => {
                                reject(new Error(`Bild konnte nicht geladen werden: ${convertedFile.name}`));
                            };
                            img.src = event.target.result;
                        };
                        reader.onerror = (error) => reject(error);
                        reader.readAsDataURL(convertedFile);
                    })
                    .catch(error => reject(error));
                return;
            }

            const reader = new FileReader();
            reader.onload = (event) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');

                    const targetWidth = this.options.thumbnailTargetWidth;
                    const targetHeight = this.options.thumbnailTargetHeight;

                    canvas.width = targetWidth;
                    canvas.height = targetHeight;

                    let drawWidth = img.width;
                    let drawHeight = img.height;
                    const imgAspectRatio = img.width / img.height;
                    const canvasAspectRatio = targetWidth / targetHeight;

                    if (imgAspectRatio > canvasAspectRatio) {
                        drawWidth = targetWidth;
                        drawHeight = targetWidth / imgAspectRatio;
                    } else {
                        drawHeight = targetHeight;
                        drawWidth = targetHeight * imgAspectRatio;
                    }

                    const offsetX = (targetWidth - drawWidth) / 2;
                    const offsetY = (targetHeight - drawHeight) / 2;

                    if (this.options.thumbnailType === 'image/jpeg' && (file.type === 'image/png' || file.type === 'image/gif')) {
                        ctx.fillStyle = '#FFFFFF';
                        ctx.fillRect(0, 0, targetWidth, targetHeight);
                    }

                    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

                    try {
                        const thumbnailDataUrl = canvas.toDataURL(this.options.thumbnailType, this.options.thumbnailQuality);
                        
                        // Check if we need to resize the full image
                        if (this.options.maxImageDimension) {
                            const resizedCanvas = this._resizeImageIfNeeded(img, this.options.maxImageDimension);
                            if (resizedCanvas) {
                                // Create a new resized file
                                const mimeType = file.type || 'image/jpeg';
                                resizedCanvas.toBlob((blob) => {
                                    const resizedFile = new File([blob], file.name, {
                                        type: mimeType,
                                        lastModified: Date.now()
                                    });
                                    resolve({ dataUrl: thumbnailDataUrl, convertedFile: resizedFile });
                                }, mimeType, 0.9);
                                return;
                            }
                        }
                        
                        // No resize needed, return just the thumbnail
                        resolve(thumbnailDataUrl);
                    } catch (e) {
                        console.warn("Canvas toDataURL fehlgeschlagen, versuche PNG Fallback:", e);
                        try {
                            const pngDataUrl = canvas.toDataURL('image/png');
                            resolve(pngDataUrl);
                        } catch (pngError) {
                            reject(new Error(`Konnte Thumbnail nicht erstellen: ${pngError.message}`));
                        }
                    }
                };
                img.onerror = (err) => {
                    reject(new Error(`Bild konnte nicht geladen werden: ${file.name}`));
                };
                img.src = event.target.result;
            };
            reader.onerror = (error) => reject(error);
            reader.readAsDataURL(file);
        });
    }

    _createImagePreviewDOM(fileData) {
        const wrapper = document.createElement('div');
        wrapper.classList.add(this.options.imageUploadedClass);
        wrapper.dataset.fileId = fileData.id;

        const img = document.createElement('img');
        img.src = fileData.src;
        img.alt = fileData.name;
        // NEU: Rotation anwenden
        img.style.transform = `rotate(${fileData.rotation || 0}deg)`;

        // NEU: Button-Container erstellen
        const buttonContainer = document.createElement('div');
        buttonContainer.classList.add('image-buttons');

        // NEU: Rotations-Button erstellen
        const rotateButton = document.createElement('button');
        rotateButton.classList.add(this.options.rotateButtonClass);
        rotateButton.type = 'button';
        rotateButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M8 3a5 5 0 1 1-4.546 2.914.5.5 0 0 0-.908-.417A6 6 0 1 0 8 2v1z"/><path d="M8 4.466V.534a.25.25 0 0 0-.41-.192L5.23 2.308c-.12.1-.12.284 0 .384l2.36 1.966A.25.25 0 0 0 8 4.466z"/></svg>`;
        rotateButton.title = "Bild drehen (links)";
        rotateButton.addEventListener('click', (e) => {
            e.stopPropagation();
            this._rotateImage(fileData.id);
        });

        const deleteButton = document.createElement('button');
        deleteButton.classList.add(this.options.deleteButtonClass);
        deleteButton.type = 'button';
        deleteButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M13.854 2.146a.5.5 0 0 1 0 .708l-11 11a.5.5 0 0 1-.708-.708l11-11a.5.5 0 0 1 .708 0Z"/><path fill-rule="evenodd" d="M2.146 2.146a.5.5 0 0 0 0 .708l11 11a.5.5 0 0 0 .708-.708l-11-11a.5.5 0 0 0-.708 0Z"/></svg>`;
        deleteButton.title = "Bild entfernen";
        deleteButton.addEventListener('click', (e) => {
            e.stopPropagation();
            this._removeImage(fileData.id);
        });

        // Buttons in den Container einfügen
        buttonContainer.appendChild(rotateButton);
        buttonContainer.appendChild(deleteButton);

        const info = document.createElement('div');
        info.classList.add('image-info');
        info.textContent = fileData.name.length > 20 ? fileData.name.substring(0, 17) + '...' : fileData.name;
        info.title = fileData.name;

        wrapper.appendChild(img);
        wrapper.appendChild(buttonContainer); // NEU: Button-Container hinzufügen
        wrapper.appendChild(info);
        return wrapper;
    }

    // NEU: Methode zum Rotieren von Bildern
    _rotateImage(fileId) {
        const fileData = this.filesData.find(fd => fd.id === fileId);
        if (!fileData) return;

        // Rotation um 90 Grad nach links (gegen den Uhrzeigersinn)
        fileData.rotation = (fileData.rotation || 0) - 90;

        // Normalisierung auf 0-359 Grad
        if (fileData.rotation <= -360) {
            fileData.rotation += 360;
        }

        // Bild im DOM aktualisieren
        const img = fileData.element.querySelector('img');
        if (img) {
            img.style.transform = `rotate(${fileData.rotation}deg)`;
        }

        // Callback ausführen
        this.options.onImageRotated(fileData, fileData.element);
    }

    _createErrorPreviewDOM(fileName, errorMessage) {
        const wrapper = document.createElement('div');
        wrapper.classList.add(this.options.imageUploadedClass, 'image-error');
        wrapper.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"></path></svg>
            <span>${fileName}</span>
            <span>${errorMessage}</span>`;
        return wrapper;
    }

    _convertImageOnServer(file) {
        return new Promise((resolve, reject) => {
            const formData = new FormData();
            formData.append('image', file);

            // Use AI_PLATFORM_SERVICE_SERVER_URL if available, otherwise fallback
            const serverUrl = window.AI_PLATFORM_SERVICE_SERVER_URL || 'https://ai-platform-service.selvy.de';
            const endpoint = `${serverUrl}/api/convert-image`;

            fetch(endpoint, {
                method: 'POST',
                headers: { 'X-KE-Api-Key': window.AI_PLATFORM_SERVICE_API_KEY || '' },
                body: formData
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Server returned ${response.status}: ${response.statusText}`);
                }
                // Get the converted filename from header
                const convertedFilename = response.headers.get('X-Converted-Filename') || file.name.replace(/\.(heic|heif)$/i, '.jpg');
                const contentType = response.headers.get('Content-Type') || 'image/jpeg';
                
                return response.blob().then(blob => ({
                    blob: blob,
                    filename: convertedFilename,
                    contentType: contentType
                }));
            })
            .then(result => {
                // Create a new File object from the blob
                const convertedFile = new File([result.blob], result.filename, {
                    type: result.contentType,
                    lastModified: Date.now()
                });
                resolve(convertedFile);
            })
            .catch(error => {
                console.error('Fehler bei der Bildkonvertierung:', error);
                reject(new Error(`Konnte ${file.name} nicht konvertieren: ${error.message}`));
            });
        });
    }


    _removeImage(fileId) {
        const index = this.filesData.findIndex(fd => fd.id === fileId);
        if (index > -1) {
            const fileData = this.filesData[index];
            if (fileData.element) {
                fileData.element.remove();
            }
            this.filesData.splice(index, 1);
            this._requestUpdate(() => {
                this._updateUIState();
                this.options.onFileRemoved(fileData, fileData.element);
                this.options.onFilesChanged(this.getFiles());
            });
        }
    }

    _updateUIState() {
        const hasFilesCurrently = this.filesData.length > 0;
        if (this._initialHasFiles === undefined && hasFilesCurrently) {
            this._initialHasFiles = true;
        }
        const shouldHaveFilesClass = this._initialHasFiles || hasFilesCurrently;
        this.element.classList.toggle(this.options.hasFilesClass, shouldHaveFilesClass);
        if (shouldHaveFilesClass) {
            this.element.classList.toggle(this.options.isEmptyClass, !hasFilesCurrently);
        } else {
            this.element.classList.remove(this.options.isEmptyClass);
        }
    }

    _requestUpdate(callback) {
        if (this._rafId) {
            cancelAnimationFrame(this._rafId);
        }
        this._rafId = requestAnimationFrame(() => {
            callback();
            this._rafId = null;
        });
    }

    getFiles() {
        return this.filesData.filter(fd => fd.file).map(fd => fd.file);
    }

    getAllFileData() {
        return [...this.filesData];
    }

    // NEU: Methode um Rotation-Daten zu erhalten
    getFilesWithRotation() {
        return this.filesData.map(fd => ({
            file: fd.file,
            rotation: fd.rotation || 0,
            name: fd.name,
            id: fd.id,
            isPreloaded: fd.isPreloaded
        }));
    }

    clear() {
        this.filesData.forEach(fd => {
            if (fd.element) {
                fd.element.remove();
            }
        });
        this.filesData = [];
        this._initialHasFiles = false;
        this._requestUpdate(() => {
            this._updateUIState();
            this.options.onFilesCleared();
            this.options.onFilesChanged(this.getFiles());
        });
    }

    destroy() {
        if (this.sortableInstance) {
            this.sortableInstance.destroy();
            this.sortableInstance = null;
        }
        if (this._rafId) {
            cancelAnimationFrame(this._rafId);
            this._rafId = null;
        }
        this.clear();
        if (this.inputField) {
            this.inputField.removeEventListener('change', this._boundHandleFileSelect);
        }
        if (this.element) {
            this.element.removeEventListener('dragover', this._boundHandleFileDragOver);
            this.element.removeEventListener('dragleave', this._boundHandleFileDragLeave);
            this.element.removeEventListener('drop', this._boundHandleFileDrop);
            this.element.innerHTML = '';
            const classList = ['image-previewer', this.options.hasFilesClass, this.options.loadingClass, this.options.dragOverFileClass, this.options.isEmptyClass];
            this.element.classList.remove(...classList);
        }
        this.inputField = null;
        this.uploadTextContainer = null;
        this.uploadedFilesDiv = null;
        this._boundHandleFileSelect = null;
        this._boundHandleFileDragOver = null;
        this._boundHandleFileDragLeave = null;
        this._boundHandleFileDrop = null;
    }
}