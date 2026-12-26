/**
 * Enginesis unit tests.
 * Expects the UserData module to load and operate as designed.
 * See Expect interface at https://jestjs.io/docs/expect
 */
import { Enginesis } from "../../public/js/enginesis";
import fetch from "node-fetch";

/**
 * @jest-environment jsdom
 */

test('use jsdom in this test file', function() {
    const element = document.createElement('div');
    expect(element).not.toBeNull();
});

test('Expect enginesis to exist and contain required functions', function() {
    expect(Enginesis).toBeDefined();
    expect(Enginesis.init).toBeDefined();
    expect(Enginesis.isUserLoggedIn).toBeDefined();
    expect(Enginesis.versionGet).toBeDefined();
    expect(Enginesis.conferenceTopicList).toBeDefined();
});

test('Expect enginesis version to be #.#.#', function () {
    var version = Enginesis.versionGet();
    var versionCheck = version.match(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(-(0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(\.(0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*)?(\+[0-9a-zA-Z-]+(\.[0-9a-zA-Z-]+)*)?$/);
    expect(versionCheck).toBeTruthy();
});
