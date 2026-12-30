class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
def __copy(value)
    Array === value || Hash === value ? value.dup : value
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
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
v1 = 1
v2 = __copy(v1)
v67 = (!!__php_true(12) ^ !!__php_true(5))
v101 = (__php_true(12) ? nil : v67)
puts(v101)
v102 = nil
v24 = (0 == nil)
v1 = (v24 + v102 rescue __php_op(:+, v24, v102))
v1 = "now a string"
if v24
    while true
        v83 = (~12)
        puts(v83)
        v84 = nil
        v15 = (0 < v84)
        if v15
            v18 = StandardError.new("again")
            raise(__thrown(v18))
        end
        v11 = (0 != v84)
        break unless v11
        next
        v8 = 0
        v8 += 1
        begin
            v7 = 0
            v7 += 1
        rescue StandardError => v21
            retry
        end
    end
end
puts(v1, v2)
