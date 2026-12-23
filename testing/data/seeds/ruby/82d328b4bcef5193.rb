    proc_creator = Object.new
    def proc_creator.create(method_name)
      Proc.new do |&b|
        yield + b.send(method_name)
      end
    end
    a_proc = proc_creator.create(:call) { 7 }
    a_proc.call { 3 }.should == 10
