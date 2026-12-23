assertThrows(
    () => new Intl.Locale("en", {
      variants: Array(31).fill("posix").join("_"),
      calendar: "gregory"
    }),
    RangeError);

assertThrows(
    () => new Intl.Locale("en", {variants: "posix_posix"}),
    RangeError);

assertThrows(
    () => new Intl.Locale("en", {variants: "posix_1990"}),
    RangeError);

assertThrows(
    () => new Intl.Locale("en", {variants: "posix-posix"}),
    RangeError);

assertThrows(
    () => new Intl.Locale("en", {variants: "posix-POSIX"}),
    RangeError);

assertThrows(
    () => new Intl.Locale("en", {variants: "-posix"}),
    RangeError);

assertThrows(
    () => new Intl.Locale("en", {variants: "posix-"}),
    RangeError);

assertThrows(
    () => new Intl.Locale("en", {variants: "posix--oxendict"}),
    RangeError);

assertThrows(
    () => new Intl.Locale("en", {variants: "abc"}),
    RangeError);

assertThrows(
    () => new Intl.Locale("en", {variants: "abcdefghi"}),
    RangeError);

// Valid variants should work.
assertEquals("en-u-va-posix", new Intl.Locale("en", {variants: "posix"}).toString());
assertEquals(
    "en-oxendict-spanglis",
    new Intl.Locale("en", {variants: "spanglis-oxendict"}).toString());
