    format_str = "wrong constant name %s"
    interpolated_str = "\u3042"
    assert_predicate format_str, :ascii_only?
    refute_predicate interpolated_str, :ascii_only?

    str = format_str % interpolated_str
    refute_predicate str, :ascii_only?
