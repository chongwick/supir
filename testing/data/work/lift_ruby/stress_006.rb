SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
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
v1 = 1
v2 = 2
v3 = ->(*) do
    v4 = __copy(v1)
    v31 = []
    puts(v1)
    v61 = nil
    v4 = (v61 + v31 rescue __php_op(:+, v61, v31))
    v2 = __copy(v4)
    return v4
end
puts(nil, 0, "zz")
v69 = (!__php_true(nil))
puts(v69)
v70 = nil
sw_40 = case v70
when (v70 = (v70 + 1 rescue __num(v70) + 1)) then 0
else 1
end
while true
    if sw_40 <= 0
        break
    end
    if sw_40 <= 1
        puts("__FILE__")
        v80 = nil
        v64 = (v80 != nil)
        v45 = __append((v64 ||= []), "k")
    end
    break
end
