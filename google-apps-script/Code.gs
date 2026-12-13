/**
 * Réservation Oui Dental : lit les créneaux libres et inscrit les rendez-vous dans Google Agenda.
 * À coller dans script.google.com avec le compte Google de la clinique, puis Déployer > Application Web
 * (Exécuter en tant que : moi. Qui a accès : tout le monde).
 */
var TZ = 'Africa/Algiers';
var CALENDAR_NAME = 'Oui Dental - Rendez-vous'; // créé automatiquement au premier appel
var OPEN = 9, CLOSE = 17, SLOT = 30;            // heures d'ouverture et durée en minutes
var CLOSED_DAY = 5;                             // vendredi (1 = lundi ... 7 = dimanche)
var MAX_DAYS = 60;                              // réservation possible jusqu'à 60 jours
var MAX_PER_PHONE = 2;                          // rendez-vous à venir par numéro

function doGet(e) {
  var date = String((e && e.parameter && e.parameter.date) || '');
  return json({ ok: true, date: date, slots: freeSlots(date) });
}

function doPost(e) {
  var d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return json({ ok: false, error: 'invalid' }); }
  var name = clean(d.name, 80), phone = clean(d.phone, 20), reason = clean(d.reason, 60), note = clean(d.note, 300);
  var date = String(d.date || ''), time = String(d.time || '');
  if (d.website || !name || !/^(\+?213|0)[\s.-]*[5-7]([\s.-]*\d){8}$/.test(phone)) return json({ ok: false, error: 'invalid' });

  var lock = LockService.getScriptLock(); // deux patients ne peuvent pas prendre le même créneau
  lock.waitLock(20000);
  try {
    if (freeSlots(date).indexOf(time) === -1) return json({ ok: false, error: 'taken', slots: freeSlots(date) });
    var cal = calendar();
    var digits = phone.replace(/\D/g, '');
    var now = new Date();
    var mine = cal.getEvents(now, new Date(now.getTime() + MAX_DAYS * 86400000)).filter(function (ev) {
      return ev.getDescription().indexOf('Tel: ' + digits) !== -1;
    });
    if (mine.length >= MAX_PER_PHONE) return json({ ok: false, error: 'limit' });
    var start = at(date, time);
    cal.createEvent(reason + ' - ' + name, start, new Date(start.getTime() + SLOT * 60000), {
      description: 'Patient: ' + name + '\nTel: ' + digits + '\nSoin: ' + reason + (note ? '\nPrécisions: ' + note : '') + '\nRéservé depuis le site'
    });
    return json({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function freeSlots(date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return [];
  var dayStart = at(date, '00:00');
  var now = new Date();
  if (Utilities.formatDate(dayStart, TZ, 'u') == CLOSED_DAY) return [];
  if (dayStart.getTime() > now.getTime() + MAX_DAYS * 86400000) return [];
  // Un événement sur toute la journée dans cet agenda ferme le jour (congé, férié).
  var events = calendar().getEvents(dayStart, new Date(dayStart.getTime() + 86400000));
  var out = [];
  for (var m = OPEN * 60; m + SLOT <= CLOSE * 60; m += SLOT) {
    var time = pad(Math.floor(m / 60)) + ':' + pad(m % 60);
    var s = at(date, time), f = new Date(s.getTime() + SLOT * 60000);
    var busy = events.some(function (ev) { return ev.getStartTime() < f && ev.getEndTime() > s; });
    if (!busy && s > now) out.push(time);
  }
  return out;
}

function calendar() {
  return CalendarApp.getCalendarsByName(CALENDAR_NAME)[0] || CalendarApp.createCalendar(CALENDAR_NAME, { timeZone: TZ });
}
function at(date, time) { return Utilities.parseDate(date + ' ' + time, TZ, 'yyyy-MM-dd HH:mm'); }
function pad(n) { return (n < 10 ? '0' : '') + n; }
function clean(v, max) { return String(v || '').replace(/[\r\n]+/g, ' ').trim().slice(0, max); }
function json(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
