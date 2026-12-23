    md = 'haystack'.match(/(?<t>t(?<a>ack))/)
    md.match_length(:a).should == 3
    md.match_length(:t).should == 4
