  ObjectSpace.define_finalizer("") do
    Thread::Mutex.new.lock
  end
