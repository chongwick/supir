    dynamic = %w(this string is frozen).join(' ').freeze

    dynamic.should_not.equal?("this string is frozen".freeze)

    (-dynamic).should.equal?("this string is frozen".freeze)
    (-dynamic).should.equal?((-"this string is frozen").freeze)
