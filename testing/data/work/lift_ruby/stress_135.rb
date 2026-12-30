SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def __js_and(left, right)
    __js_true(left) ? right : left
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
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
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
def __invoke(value, ...)
    value.respond_to?(:call) ? value.call(...) : nil
end
def run_58(*)
    v6 = nil
    return v6
end
def fact_1(v3 = 2, *)
    v6 = nil
    return v6
    v36 = nil
    puts(v36)
    v21 = nil
    v16 = fact_1(v21)
    if __php_true(v16)
        v6 = 1
        v25 = nil
        v30 = __invoke(0, v25)
        v22 = (v30 + v25 rescue __js_op(:+, v30, v25))
        v28 = __js_and(v22, 5)
        if __js_true(v28)
            return
            v62 = run_58()
            v72 = (v62 % 7 rescue __php_op(:%, v62, 7))
            v23 = ->(v25) do
                v22 = (v30 + v25 rescue __js_op(:+, v30, v25))
                return v22
            end
            sw_73 = case v72
            when v23 then 0
            else 1
            end
            while true
                if sw_73 <= 0
                    break
                    return
                end
                break
            end
            def hot_34(v35 = nil, v36 = nil, *)
                v37 = (v35 + v36)
                return v37
            end
        end
        v78 = __append((v30 ||= []), true)
    else
        v12 = fact_1(1)
        v6 = (v3 * v12 rescue __php_op(:*, v3, v12))
        v23 = ->(v25) do
            v22 = (v30 + v25 rescue __js_op(:+, v30, v25))
            return v22
        end
    end
end
v36 = nil
puts(v36)
v21 = nil
v16 = fact_1(v21)
v22 = 0
v18 = __assert(v22, 720)
