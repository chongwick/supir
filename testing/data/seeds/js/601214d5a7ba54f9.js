function shouldBe(actual, expected) {
    if (actual !== expected)
        throw new Error('bad value: ' + actual);
}

function shouldThrow(func, errorMessage) {
    var errorThrown = false;
    var error = null;
    try {
        func();
    } catch (e) {
        errorThrown = true;
        error = e;
    }
    if (!errorThrown)
        throw new Error('not thrown');
    if (String(error) !== errorMessage)
        throw new Error(`bad error: ${String(error)}`);
}

let validUseGrouping = [
    "min2",
    "auto",
    "always",
    false,
];

let nonListedUseGrouping = [
    "min-2",
];

let specialUseGrouping = [
    "true",
    "false",
]

validUseGrouping.forEach(function(useGrouping) {
    let nf = new Intl.NumberFormat(undefined, {useGrouping});
    shouldBe(useGrouping, nf.resolvedOptions().useGrouping);
});

nonListedUseGrouping.forEach(function(useGrouping) {
    shouldThrow(() => {
        let nf = new Intl.NumberFormat(undefined, {useGrouping});
        nf.resolvedOptions().useGrouping
    }, `RangeError: useGrouping must be either true, false, "min2", "auto", or "always"`);
});

specialUseGrouping.forEach(function(useGrouping) {
    let nf = new Intl.NumberFormat(undefined, {useGrouping});
    shouldBe("auto", nf.resolvedOptions().useGrouping);
});

// useGrouping: undefined get "auto"
shouldBe("auto",
    (new Intl.NumberFormat()).resolvedOptions().useGrouping);
shouldBe("auto",
    (new Intl.NumberFormat(undefined, {useGrouping: undefined}))
    .resolvedOptions().useGrouping);

// useGrouping: true get "always"
shouldBe("always",
    (new Intl.NumberFormat(undefined, {useGrouping: true}))
    .resolvedOptions().useGrouping);

// useGrouping: false get false
// useGrouping: "" get false
shouldBe(false,
    (new Intl.NumberFormat(undefined, {useGrouping: false}))
    .resolvedOptions().useGrouping);
shouldBe(false,
    (new Intl.NumberFormat(undefined, {useGrouping: ""}))
    .resolvedOptions().useGrouping);

// Some locales with default minimumGroupingDigits
let mgd1 = ["en"];
// Some locales with default minimumGroupingDigits{"2"}
let mgd2 = ["es", "pl", "lv", "et", "bg"];
let all = mgd1.concat(mgd2);

// Check "always"
all.forEach(function(locale) {
    let off = new Intl.NumberFormat(locale, {useGrouping: false});
    let msg = "locale: " + locale + " useGrouping: false";
    // In useGrouping: false, no grouping.
    shouldBe(3, off.format(123).length, msg);
    shouldBe(4, off.format(1234).length, msg);
    shouldBe(5, off.format(12345).length, msg);
    shouldBe(6, off.format(123456).length, msg);
    shouldBe(7, off.format(1234567).length, msg);
});

// Check false
all.forEach(function(locale) {
    let always = new Intl.NumberFormat(locale, {useGrouping: "always"});
    let msg = "locale: " + locale + " useGrouping: 'always'";
    shouldBe(3, always.format(123).length);
    // In useGrouping: "always", has grouping when more than 3 digits..
    shouldBe(4 + 1, always.format(1234).length, msg);
    shouldBe(5 + 1, always.format(12345).length, msg);
    shouldBe(6 + 1, always.format(123456).length, msg);
    shouldBe(7 + 2, always.format(1234567).length, msg);
});

// Check "min2"
all.forEach(function(locale) {
    let always = new Intl.NumberFormat(locale, {useGrouping: "min2"});
    let msg = "locale: " + locale + " useGrouping: 'min2'";
    shouldBe(3, always.format(123).length);
    // In useGrouping: "min2", no grouping for 4 digits but has grouping
    // when more than 4 digits..
    shouldBe(4, always.format(1234).length, msg);
    shouldBe(5 + 1, always.format(12345).length, msg);
    shouldBe(6 + 1, always.format(123456).length, msg);
    shouldBe(7 + 2, always.format(1234567).length, msg);
});

// Check "auto"
mgd1.forEach(function(locale) {
    let auto = new Intl.NumberFormat(locale, {useGrouping: "auto"});
    let msg = "locale: " + locale + " useGrouping: 'auto'";
    shouldBe(3, auto.format(123).length, msg);
    shouldBe(4 + 1, auto.format(1234).length, msg);
    shouldBe(5 + 1, auto.format(12345).length, msg);
    shouldBe(6 + 1, auto.format(123456).length, msg);
    shouldBe(7 + 2, auto.format(1234567).length, msg);
});
mgd2.forEach(function(locale) {
    let auto = new Intl.NumberFormat(locale, {useGrouping: "auto"});
    let msg = "locale: " + locale + " useGrouping: 'auto'";
    shouldBe(3, auto.format(123).length, msg);
    // In useGrouping: "auto", since these locales has
    // minimumGroupingDigits{"2"}, no grouping for 4 digits but has grouping
    // when more than 4 digits..
    shouldBe(4, auto.format(1234).length, msg);
    shouldBe(5 + 1, auto.format(12345).length, msg);
    shouldBe(6 + 1, auto.format(123456).length, msg);
    shouldBe(7 + 2, auto.format(1234567).length, msg);
});
