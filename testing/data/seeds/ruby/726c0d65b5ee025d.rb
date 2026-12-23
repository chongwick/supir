    filename = Object.new
    def filename.to_str() "file.rb" end

    err = begin
            Object.new.instance_eval("raise", filename)
          rescue => e
            e
          end
    err.backtrace.first.split(":")[0].should == "file.rb"
