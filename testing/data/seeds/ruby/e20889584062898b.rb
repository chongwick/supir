    -> {
      eval <<-CODE
      case 4
      else
        true
      end
      CODE
    }.should.raise(SyntaxError)
