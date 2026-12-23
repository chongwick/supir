      %w(UTF8-SoftBank
         SJIS-SoftBank).each do |n|
        assert_include Encoding.name_list, n, "encoding not found: #{n}"
      end
