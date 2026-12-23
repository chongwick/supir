    lineno = Object.new
    def lineno.to_int() 15 end

    err = begin
            Object.new.instance_eval("raise", "file.rb", lineno)
          rescue => e
            e
          end
    err.backtrace.first.split(":")[1].should == "15"
