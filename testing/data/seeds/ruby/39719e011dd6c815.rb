    t = Time.now
    t2 = t.dup
    t.gmtime

    t2.should_not.gmt?
