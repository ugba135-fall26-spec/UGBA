/**
 * Speed.gs: makes scanning faster. Add it next to Code.gs (Apps Script: + > Script > name it "Speed").
 *
 * The check-in page downloads the roster once with apiRoster() and refreshes it about every
 * 45 seconds. ID scans and Find-by-name searches are then answered instantly in the browser
 * instead of waiting for a round trip to Google. Check-ins and check-outs are still saved,
 * and checked, by the server in Code.gs, so two stations can never hand out the same sheet.
 *
 * This file only reads the roster. It uses the helpers in Code.gs and changes nothing there.
 * Without this file the page still works, just with a server lookup on every scan.
 */
function apiRoster() {
  return api_(function () {
    var ss = ss_();
    assertStaff_(ss);
    var R = loadRoster_(ss), W = walkins_(ss);
    return {
      ok: true,
      students: R.students.map(function (s) {
        return { key: s.idKey, id: s.id, name: s.name, existing: s.sheet ? existing_(ss, s) : null };
      }),
      stats: stats_(ss, R, W)
    };
  });
}
