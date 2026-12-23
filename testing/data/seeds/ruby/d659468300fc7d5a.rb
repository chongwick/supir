        old_charmap = Encoding.locale_charmap
        ENV['LC_ALL'] = 'C'
        Encoding.locale_charmap.should == old_charmap
