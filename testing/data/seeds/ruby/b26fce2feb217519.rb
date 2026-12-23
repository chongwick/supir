      %w(UTF8-KDDI
         SJIS-KDDI
         ISO-2022-JP-KDDI
         stateless-ISO-2022-JP-KDDI).each do |n|
        assert_include Encoding.name_list, n, "encoding not found: #{n}"
      end
