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
v41 = nil
v29 = (v41 < 9 rescue __php_op(:<, v41, 9))
v20 = Float::EPSILON
v25 = []
v25 = (v25 + 1 rescue __num(v25) + 1)
v30 = v25
puts(0, true, nil, false, nil, Float::NAN, v29, "text\n\"q\" $x \#{y}", v20, v30, (-7), nil, "text\n\"q\" $x \#{y}")
puts(1208925819614629174706176)
v17 = Float::INFINITY
v18 = (-9223372036854775808)
v19 = Float::MAX
v21 = (-Float::INFINITY)
v22 = ""
v23 = nil
sw_34 = 0
while true
    if sw_34 <= 0
        begin
        rescue StandardError => v41
            break
        end
        v9 = "caf\u{e9} \u{2603}"
        v39 = __append((v9 ||= []), [])
        return
    end
    break
end
v24 = []
