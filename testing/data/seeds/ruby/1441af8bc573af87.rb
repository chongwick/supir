    r = /hay/
    m = 'haystack'.match(r)
    m.regexp.object_id.should == r.object_id
