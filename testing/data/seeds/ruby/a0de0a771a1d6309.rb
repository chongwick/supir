    md = 'haystack'.match(/(?<t>t)(?<a>all)?/)
    md.match_length(:t).should == 1
    md.match_length(:a).should == nil
