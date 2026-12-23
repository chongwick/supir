      File.open(__FILE__, 'r') do |f|
        -> {
          # TIOCGWINSZ in /usr/include/asm-generic/ioctls.h
          f.ioctl 0x5413, nil
        }.should.raise(SystemCallError)
      end
