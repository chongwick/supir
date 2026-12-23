class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
v21 = nil
v2 = nil
Object.define_method(:late_1) do |v7 = nil, *v8|
    raise(__thrown(nil))
    Object.define_method(:inner_9) do |*|
        v10 = (v7 + v2 rescue __php_op(:+, v7, v2))
        return v10
        begin
            Object.define_method(:run_60) do |*|
                return
                v62 = v21
                return v62
            end
            v12 = inner_9()
            raise(__thrown(v12))
        rescue StandardError, SystemStackError => v78
            v78 = __caught(v78)
        end
    end
    v12 = inner_9()
    return v12
end
v4 = late_1(nil)
puts(v4)
v2 = 10
v17 = v2.map(method(:late_1))
puts(v17)
puts(nil)
v21 = nil
