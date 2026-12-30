def __ushr(left, right)
    (__to_i(left) & 0xffffffff) >> (__to_i(right) & 31)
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
def __php_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __php_op(op, left, right)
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
v3 = nil
v43 = nil
v40 = nil
while (v43 = __ushr((v40 = 0), (@n = (@n + 2 rescue __php_op(:+, @n, 2)))))
    if 3
        redo
    end
    v40 += 1
end
class Base_8
    def initialize(*)
    end
    def self.hello(*)
        puts(1)
        v34 = nil
        return v34
    end
end
class Counter_14 < Base_8
    attr_accessor :n
    STEP = "again"
    @@log = nil
    def __fields_14
        @n = Float::EPSILON
    end
    def initialize(*)
        __fields_14()
        super
    end
end
begin
    v43 += 1
    v53 = nil
    v2 = (v53 + "hi")
    puts(v2)
    v7 = nil
    if v7
        v2 = 0
        while __php_try(:>, 8, (v3 = 6))
            while true
            break
            break
            end
            v2 = (v53 + "hi")
        end
        raise("again")
    end
rescue StandardError => v64
end
