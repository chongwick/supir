    m1 = Mutex.new
    m2 = Mutex.new
    m2.lock
    synchronized = false

    th = Thread.new do
      -> do
        m1.synchronize do
          synchronized = true
          m2.lock
          raise Exception
        end
      end.should.raise(Exception)
    end

    Thread.pass until synchronized

    m1.locked?.should == true
    m2.unlock
    th.join
    m1.locked?.should == false
