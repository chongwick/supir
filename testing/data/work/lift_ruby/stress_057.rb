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
class Base_54
    def initialize(*)
    end
    def self.hello(*)
        return "hi"
    end
end
class Counter_60 < Base_54
    attr_accessor :n
    STEP = 8
    @@log = nil
    def __fields_60
        @n = 0
    end
    def initialize(v63 = (-Float::INFINITY), *)
        __fields_60()
        v64 = self
        v65 = (@n = v63)
    end
end
v45 = proc do |v46|
    v48 = (v46 == 2)
    if v48
        next 0
    end
    v41 = 0
    v41 = (v41.to_s + 0.to_s)
end
v1 = 1
v2 = 2
v3 = ->(*) do
    v4 = __copy(v1)
    puts(Counter_60)
    v77 = nil
    v4 = (v77 + 5 rescue __php_op(:+, v77, 5))
    v2 = __copy(v4)
    return 2
end
v9 = v3.call()
v25 = 0
v38 = v25
v25 += 1
puts(v9, v38, v2)
