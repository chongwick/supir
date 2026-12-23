    bug22722 = '[Bug #22722]'
    [Encoding::UTF_16LE, Encoding::UTF_16BE].each do |enc|
      %i[length size chars codepoints grapheme_clusters].each do |m|
        s = String.new("", encoding: enc)
        s.__send__(m)
        assert_not_predicate(s, :ascii_only?, "#{bug22722} #{enc} #{m}")
      end

      {
        "read(0)" => ->(f, s) { f.read(0, s) },
        "read at EOF" => ->(f, s) { f.seek(0, :END); f.read(1, s) },
        "readpartial at EOF" => ->(f, s) {
          f.seek(0, :END)
          assert_raise(EOFError) { f.readpartial(1, s) }
        },
        "sysread at EOF" => ->(f, s) {
          f.sysseek(0, :END)
          assert_raise(EOFError) { f.sysread(1, s) }
        },
      }.each do |name, pr|
        s = "ab".encode(enc)
        File.open(__FILE__) {|f| pr.call(f, s)}
        assert_equal("", s.b)
        assert_equal(enc, s.encoding)
        assert_not_predicate(s, :ascii_only?, "#{bug22722} #{enc} #{name}")
      end
    end
