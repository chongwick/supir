if (this.Temporal && this.Intl) {
  const md = new Temporal.PlainMonthDay(true, true);
  const format = Intl.DateTimeFormat("ast", {timeStyle: "short"});
  // This should throw due to a mismatched calendar
  assertThrows(() => format.format(md));
}
