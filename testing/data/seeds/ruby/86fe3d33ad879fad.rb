    proc_creator = Object.new
    def proc_creator.create
      Proc.new do |&b|
        yield
      end
    end
    a_proc = proc_creator.create { 7 }
    a_proc.call { 3 }.should == 7
