    md = 'haystack'.match(/(?<t>t(?<a>ack))/)
    md.match(:a).should == 'ack'
    md.match(:t).should == 'tack'
