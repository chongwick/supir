v2 = 2.times()
v15 = v2.map() do
    v13 = Ractor.new() do
        v24 = Thread::Mutex.new()
        v25 = Thread::ConditionVariable.new()
        begin
            v30 = v24.synchronize() do
                v28 = v25.broadcast()
                next v28
            end
        rescue StandardError => v32
        end
        v11 = 1000.times() do
            v7 = :itself
            v8 = Object.instance_method(v7)
            v9 = self
            v10 = v8.bind_call(v9)
        end
        next v11
    end
    next v13
end
v20 = v15.each() do |v17|
    v18 = v17.join()
    next v18
    v55 = Thread::Mutex.new()
    v56 = Thread::ConditionVariable.new()
    begin
        v61 = v55.synchronize() do
            v59 = v56.broadcast()
            next v59
        end
    rescue StandardError => v63
    end
end
v22 = :ok
v23 = v22.itself()
