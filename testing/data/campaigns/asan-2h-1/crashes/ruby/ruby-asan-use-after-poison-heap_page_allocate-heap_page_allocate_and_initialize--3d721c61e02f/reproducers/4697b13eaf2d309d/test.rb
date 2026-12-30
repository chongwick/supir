SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __regex(source, flags)
    options = (flags.include?("i") ? 1 : 0) | (flags.include?("x") ? 2 : 0) | (flags.include?("m") ? 4 : 0)
    Regexp.new(source, options)
rescue RegexpError, ArgumentError
    Regexp.new(Regexp.escape(source))
end
def __append(object, value)
    if Hash === object
        object[(object.keys.grep(Integer).max || -1) + 1] = value
    elsif object.respond_to?(:<<)
        object << value
    end
    value
rescue *SEQ_TOLERATED
    value
end
class Embedded
    def initialize()
        v706 = self
        v707 = (@ivar = 0)
    end
    def get()
        v709 = self
        v710 = @ivar
        return v710
    end
end
v2 = 2.times()
v7 = v2.map() do |v4|
    v5 = v4.to_s()
    next v5
end
v8 = v7.shuffle()
v11 = proc do |v12|
    v317 = 32767
    if v12
        v330 = v8.call(v12, v317)
        v1337 = 0
        v1340 = (1000 && v1337)
        if v1340
            break
        end
    end
    v13 = v12.to_s()
    next v13
end
begin
    v555 = "".match?(false)
    v514 = v555.tr_s!(v8, "r")
rescue StandardError => v516
end
v18 = 200.times()
v23 = v18.map() do |v20|
    v21 = v20.to_s()
    next v21
    next 0
end
v24 = v23.shuffle()
v26 = 500.times()
v31 = v26.map() do |v28|
    v29 = v28.to_s()
    next v29
    begin
        v693 = RubyVM::InstructionSequence.compile("/x")
    rescue Exception => v695
    end
end
v32 = v31.shuffle()
v35 = proc do |v36|
    v37 = v36.to_s()
    next v37
    next 0
end
v34 = 0.times()
v39 = v34.map(&v35)
v40 = v39.shuffle()
v145 = proc do |v146|
end
v42 = 2501.times()
v47 = v42.map() do |v44|
    def foo(v140)
        v428 = Object.new()
        v425 = nil
        v438 = (0...v425)
        v440 = Set.[](v428, *v438)
        v448 = v440.each() do |v445|
            v1351 = 0
            v1357 = "ola"
            while v1357.bytesize()
                v1351 += 1
                v1354 = (v1351 > 1000)
                if v1354
                    break
                end
                v1343 = (v445 + 1)
            end
            begin
                v442 = []
                v1130 = __regex("", "")
                v1131 = "".match?(v1130)
                v1119 = v442.tr_s!(v1131, "r")
            rescue StandardError => v1121
            end
            v446 = __append((v442 ||= []), v445)
            v447 = Fiber.yield()
        end
        return v448
    end
    begin
        v413 = Object.new()
        v418 = v413.instance_eval() do
            v496 = ->() do
                v497 = :foo
                return v497
            end
            v416 = initialize_copy((-4503599627370496))
            next v416
        end
    rescue StandardError => v420
    end
    v45 = v44.to_s()
    next v45
end
v48 = v47.shuffle()
v50 = 2500.times()
v55 = v50.map() do |v52|
    next 0
    v379 = v52.to_s()
    next v379
end
v56 = v55.shuffle()
v58 = 5000.times()
v63 = v58.map() do |v60|
    next v39
end
v64 = v63.shuffle()
v66 = 10000.times()
v71 = v66.map() do |v68|
    v69 = v68.to_s()
    next v69
end
v72 = v71.shuffle()
v74 = 20000.times()
v79 = v74.map() do |v76|
    v131 = 1000.times()
    v136 = v131.map(&v35)
    v137 = v136.shuffle()
    next "2.554021731435405e+163"
end
v80 = v79.shuffle()
v83 = proc do |v84|
    v85 = v84.to_s()
    next v85
    v464 = ThreadGroup.new()
    begin
        v482 = v64.add(v464)
        def a0()
        end
    rescue StandardError => v484
    end
end
v641 = :a
v88 = v641.shuffle()
v427 = true
v95 = v427.map() do |v92|
    v93 = v92.to_s()
    next v93
end
v96 = v95.shuffle()
v97 = v72.max()
