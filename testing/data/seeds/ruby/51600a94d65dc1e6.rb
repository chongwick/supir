    t = 16
    n = 1000
    go = false
    superclass = Class.new

    threads = t.times.map do
      Thread.new do
        Thread.pass until go
        n.times.map do
          Class.new(superclass)
        end
      end
    end

    go = true
    classes = threads.map(&:value)

    superclass.subclasses.size.should == t * n
    superclass.subclasses.each { |c| c.should.is_a?(Class) }
