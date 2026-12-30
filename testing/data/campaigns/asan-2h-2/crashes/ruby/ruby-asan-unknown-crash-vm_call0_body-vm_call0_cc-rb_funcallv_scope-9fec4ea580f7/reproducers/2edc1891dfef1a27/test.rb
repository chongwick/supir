class C_40
    attr_accessor :a
    attr_accessor :b
    def __fields_40
        @b = 42
    end
    def initialize(*)
        __fields_40()
    end
    def m(*)
        return 42
    end
end
v38 = Ractor.new() do
    v3 = nil
    v4 = 1.0
    v2 = IO.pipe()
    v3, v4 = *v2
    v7 = 3.times()
    v14 = v7.map() do
        v12 = Thread.new() do
            v135 = (-59734090450462480092384049604830976376887859531148103803093112493)
            v136 = (5181013159871685724135944379095645225188360725917119022722046448 & v135 rescue __python_op(:&, 5181013159871685724135944379095645225188360725917119022722046448, v135))
            v10 = v136.wait_readable()
            next v10
        end
        next v12
    end
    v16 = sleep(0.5)
    v18 = v4.write("x")
    v24 = v14.count() do |v20|
        v22 = v20.join(5)
        next v22
    end
    v29 = v14.each() do |v26|
        v27 = v26.kill()
        next v27
    end
    v58 = nil
    v65 = ("\#1.2: x === (x = 1) throw ReferenceError. Actual: ".to_s + v58.to_s)
    if v65
        next "ok"
    else
        v36 = "only #{v24} of 3 waiters were woken"
        next v36
    end
end
v39 = v38.value()
