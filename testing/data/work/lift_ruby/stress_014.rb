def __copy(value)
    Array === value || Hash === value ? value.dup : value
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
v1 = 1
class Base_7
    def initialize(*)
    end
end
class Counter < Base_7
    attr_accessor :n
    STEP = 8
    @@log = nil
    def __fields_13
        @n = 0
    end
    def initialize(*)
        __fields_13()
        super
    end
end
v26 = Counter.new(false)
v2 = __copy(v26)
v20 = self
v1 = (v20 + (-0.0) rescue __php_op(:+, v20, (-0.0)))
v1 = "now a string"
puts(v1, v2)
