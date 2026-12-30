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
v15 = nil
v1 = []
sw_2 = case v1
when 3 then 0
when (v15 = []) then 2
else 1
end
while true
    if sw_2 <= 0
        begin
            return
            return
            sw_24 = 0
            while true
                if sw_24 <= 0
                    return
                    v29 = __append((v15 ||= []), 0)
                end
                break
            end
        rescue StandardError => v42
        end
        puts("a")
    end
    if sw_2 <= 1
        break
        v23 = (0 % "a" rescue __php_op(:%, 0, "a"))
        puts(v23)
    end
    if sw_2 <= 2
        puts("a")
        break
    end
    break
end
