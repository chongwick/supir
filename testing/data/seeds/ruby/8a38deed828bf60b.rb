    ["\u3042", "\u00e9z", "\u{1f600}"].each do |content|
      source = "a # \\u{#{content}}\n"
      re = eval("/#{source}/x")
      assert_equal(source, re.source)
      assert_predicate(re.source, :valid_encoding?)
      assert_match(re, "a")
    end
