      -> {
        eval <<~RUBY
          case 1
          when 2
            :foo
          when 2
            :bar
          end
        RUBY
      }.should complain(/warning: 'when' clause on line \d+ duplicates 'when' clause on line \d+ and is ignored/, verbose: true)
