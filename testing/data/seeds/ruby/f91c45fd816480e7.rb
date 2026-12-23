    w = ->(line) { "warning: 'when' clause on line #{line} duplicates 'when' clause on line 3 and is ignored" }
    assert_warning(/#{w[3]}.+#{w[4]}.+#{w[4]}.+#{w[5]}.+#{w[5]}/m) {
      eval %q{
        case 1
        when 1, 1
        when 1, 1
        when 1, 1
        end
      }
    }
    assert_warning(/#{w[3]}.+#{w[4]}.+#{w[5]}.+#{w[5]}/m) {
      a = a = 1
      eval %q{
        case 1
        when 1, 1
        when 1, a
        when 1, 1
        end
      }
    }
    assert_warning(/#{w[3]}/) {
      eval %q{
        case 1
        when __LINE__, __LINE__
        when 3, 3
        when 3, 3
        end
      }
    }
    assert_warning(/#{w[3]}/) {
      eval %q{
        case 1
        when __FILE__, __FILE__
        when "filename", "filename"
        when "filename", "filename"
        end
      }, binding, "filename"
    }
    assert_warning(/#{w[3]}/) {
      eval %q{
        case 0.0
        when 0.0, -0.0
        end
      }
    }
