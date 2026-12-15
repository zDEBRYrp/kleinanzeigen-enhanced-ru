FullCalendar.globalLocales.push(function () {
  "use strict";

  var de = {
    code: 'ru',
    week: {
      dow: 1, // Monday is the first day of the week.
      doy: 4, // The week that contains Jan 4th is the first week of the year.
    },
    buttonText: {
      prev: "Назад",
      next: "Вперёд",
      today: "Сегодня",
      year: "Год",
      month: "Месяц",
      week: "Неделя",
      day: "День",
      list: "Расписание",
    },
    weekText: 'Неделя',
    allDayText: "Весь день",
    moreLinkText: function(n) {
      return "Ещё " + n
    },
    noEventsText: "Нет запланированных объявлений",
  };

  return de;

}());
