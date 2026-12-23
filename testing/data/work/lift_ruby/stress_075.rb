def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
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
def fact_1(v3 = "builtin", *)
    v6 = nil
    return v6
end
v16 = fact_1(6)
v3 = nil
class Base_22
    def initialize(*)
    end
    def self.hello(*)
        v12 = fact_1(720)
        return v12
    end
end
class Counter_28 < Base_22
    attr_accessor :n
    STEP = nil
    @@log = nil
    def __fields_28
        @n = 0
    end
    def initialize(*)
        __fields_28()
        super
    end
end
v41 = Counter_28.new(3)
v18 = __assert(v3, v41)
puts(720)
puts("n")
v45 = nil
v5 = (v3 <= v45 rescue __php_op(:<=, v3, v45))
puts(v5)
v43 = nil
if __php_true(v43)
    v6 = (v3 * 5 rescue __php_op(:*, v3, 5))
    return
    return
    v6 = true
    return
end
