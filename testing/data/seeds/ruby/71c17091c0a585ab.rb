      %w(UTF8-DoCoMo
         SJIS-DoCoMo).each do |n|
        assert_include Encoding.name_list, n, "encoding not found: #{n}"
      end
