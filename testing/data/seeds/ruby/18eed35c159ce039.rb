    rex = /(?<t>t(?<a>ack))/u
    md = 'haystack'.dup.force_encoding('euc-jp').match(rex)
    md[:t].encoding.should == Encoding::EUC_JP
