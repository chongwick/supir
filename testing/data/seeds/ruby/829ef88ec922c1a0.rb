    assert_equal("abcd", "abcd")
    assert_match(/abcd/, "abcd")
    assert_operator("abcd", :===, "abcd")
    # compile time string concatenation
    assert_equal("abcd", "ab" "cd")
    assert_equal("22aacd44", "#{22}aa" "cd#{44}")
    assert_equal("22aacd445566", "#{22}aa" "cd#{44}" "55" "#{66}")
    assert_operator("abc", :!~, /^$/)
    assert_operator("abc\n", :!~, /^$/)
    assert_operator("abc", :!~, /^d*$/)
    assert_equal(3, ("abc" =~ /d*$/))
    assert("" =~ /^$/)
    assert("\n" =~ /^$/)
    assert("a\n\n" =~ /^$/)
    assert("abcabc" =~ /.*a/); assert_equal("abca", $&)
    assert("abcabc" =~ /.*c/); assert_equal("abcabc", $&)
    assert("abcabc" =~ /.*?a/); assert_equal("a", $&)
    assert("abcabc" =~ /.*?c/); assert_equal("abc", $&)
    assert(/(.|\n)*?\n(b|\n)/ =~ "a\nb\n\n"); assert_equal("a\nb", $&)

    assert(/^(ab+)+b/ =~ "ababb"); assert_equal("ababb", $&)
    assert(/^(?:ab+)+b/ =~ "ababb"); assert_equal("ababb", $&)
    assert(/^(ab+)+/ =~ "ababb"); assert_equal("ababb", $&)
    assert(/^(?:ab+)+/ =~ "ababb"); assert_equal("ababb", $&)

    assert(/(\s+\d+){2}/ =~ " 1 2"); assert_equal(" 1 2", $&)
    assert(/(?:\s+\d+){2}/ =~ " 1 2"); assert_equal(" 1 2", $&)

    x = <<END;
ABCD
ABCD
END
    x.gsub!(/((.|\n)*?)B((.|\n)*?)D/m ,'\1\3')
    assert_equal("AC\nAC\n", x)

    assert_match(/foo(?=(bar)|(baz))/, "foobar")
    assert_match(/foo(?=(bar)|(baz))/, "foobaz")

    $foo = "abc"
    assert_equal("abc = abc", "#$foo = abc")
    assert_equal("abc = abc", "#{$foo} = abc")

    foo = "abc"
    assert_equal("abc = abc", "#{foo} = abc")

    assert_equal('-----', '-' * 5)
    assert_equal('-', '-' * 1)
    assert_equal('', '-' * 0)

    foo = '-'
    assert_equal('-----', foo * 5)
    assert_equal('-', foo * 1)
    assert_equal('', foo * 0)

    x = "a.gif"
    assert_equal("gif", x.sub(/.*\.([^\.]+)$/, '\1'))
    assert_equal("b.gif", x.sub(/.*\.([^\.]+)$/, 'b.\1'))
    assert_equal("", x.sub(/.*\.([^\.]+)$/, '\2'))
    assert_equal("ab", x.sub(/.*\.([^\.]+)$/, 'a\2b'))
    assert_equal("<a.gif>", x.sub(/.*\.([^\.]+)$/, '<\&>'))
