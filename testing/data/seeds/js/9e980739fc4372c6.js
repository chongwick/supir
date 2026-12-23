if (this.Intl) {
  const max_len = __native_StringMaxLength();
  const surrogate_count = Math.floor(max_len / 3) + 1;
  const unpaired_surrogates = '\uD800'.repeat(surrogate_count);

  // Fails IsStructurallyValidLanguageTag.
  assertThrows(
      () => Intl.getCanonicalLocales(unpaired_surrogates), RangeError,
      /^Invalid language tag: <string too long>$/);

  // Passes IsStructurallyValidLanguageTag via the '-x-' extension singleton,
  // then fails icu::Locale::forLanguageTag.
  assertThrows(
      () => Intl.getCanonicalLocales('en-x-' + unpaired_surrogates), RangeError,
      /^Invalid language tag: <string too long>$/);

  // Max-length ASCII tag should also keep the Invalid language tag message
  // rather than overflowing MessageFormatter into "<error>".
  assertThrows(
      () => Intl.getCanonicalLocales('a'.repeat(max_len)), RangeError,
      /^Invalid language tag: <string too long>$/);

  // Valid BCP 47 tag of length String::kMaxLength where ICU canonicalization
  // ("sh" -> "sr-Latn") expands the result past String::kMaxLength.
  const payload_len = max_len - 'sh-x-'.length;
  const chunk_count = Math.floor((payload_len - 1) / 9);
  const tail_len = payload_len - chunk_count * 9;
  const tail = tail_len <= 8 ? 'a'.repeat(tail_len) : 'aaaa-aaaa';
  const expanding_tag = 'sh-x-' + 'aaaaaaaa-'.repeat(chunk_count) + tail;

  assertThrows(
      () => Intl.getCanonicalLocales(expanding_tag), RangeError,
      /Invalid string length/);
  assertThrows(
      () => Intl.DateTimeFormat.supportedLocalesOf(expanding_tag), RangeError,
      /Invalid string length/);

  const expanded_locale = new Intl.Locale(expanding_tag);
  assertThrows(
      () => expanded_locale.toString(), RangeError, /Invalid string length/);
  assertThrows(
      () => new Intl.Locale(expanded_locale), RangeError,
      /Invalid string length/);
  assertThrows(
      () => Intl.getCanonicalLocales(expanded_locale), RangeError,
      /Invalid string length/);
}
