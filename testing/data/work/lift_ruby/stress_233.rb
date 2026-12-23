SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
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
v1 = []
return
v2 = 0
while (v2 < true rescue __php_op(:<, v2, true))
    v24 = [1, 2, 3]
    v25 = v24.shift()
    v28 = v25
    if v28
        v28 = (v25 && 3)
        next
    end
    v2 = (v2 - 1 rescue __num(v2) - 1)
    begin
        v9 = (0 * 0)
        sw_10 = 0
        while true
            if sw_10 <= 0
                v15 = __append((v1 ||= []), v2)
            end
            break
        end
        break
        break
    rescue StandardError => v50
    end
    v2 = (v2 - 1 rescue __num(v2) - 1)
end
puts(v1)
