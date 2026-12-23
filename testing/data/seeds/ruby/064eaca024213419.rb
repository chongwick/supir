    md = 'haystack'.match(/(?<t>t)(?<a>all)?/)
    md.match(:t).should == 't'
    md.match(:a).should == nil
