    for a in [1]
      a1 = a
      a1.should == a
      for b in [2]
        b1 = b
        a1.should == a
        b1.should == b
        proc {
          inside_proc = 42

          a1.should == a
          b1.should == b
          inside_proc.should == 42

          for c in [3].map { |enum_var|
            a1.should == a
            b1.should == b
            inside_proc.should == 42
            enum_var
          }
            c1 = c

            a1.should == a
            b1.should == b
            c1.should == c
            inside_proc.should == 42

            for d in [4]
              d1 = d

              a1.should == a
              b1.should == b
              c1.should == c
              d1.should == d
              inside_proc.should == 42
            end
          end
          local_variables.sort.should == [:a, :a1, :b, :b1, :c, :c1, :d, :d1, :inside_proc]
        }.call
      end
    end
    local_variables.sort.should == [:a, :a1, :b, :b1]
