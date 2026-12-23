    %w[Shift_JIS Windows-31J EUC-JP].each do |enc|
      ["\\p{\xC4ha}", "\\p{ab\xC4}", "\\P{\xC4ha}"].each do |src|
        assert_raise(RegexpError) { Regexp.new(src.b.force_encoding(enc)) }
      end
      assert_match(Regexp.new("\\p{Hiragana}".encode(enc)), "\u3042".encode(enc))
    end
