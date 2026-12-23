    g = ::Private::G.new
    -> {
      2.times do
        g.foo
        module ::Private
          class G
            private :foo
          end
        end
      end
    }.should.raise(NoMethodError)
