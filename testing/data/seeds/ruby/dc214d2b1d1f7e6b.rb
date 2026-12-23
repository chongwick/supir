    ar = []
    ecl = Thread.each_caller_location { |x| ar << x }

    (ar.map(&:to_s) - Thread.to_enum(:each_caller_location).to_a.map(&:to_s)).should.empty?
