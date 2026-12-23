      proc = :foobar.to_proc
      proc.to_s.should.include?('(&:foobar)')
