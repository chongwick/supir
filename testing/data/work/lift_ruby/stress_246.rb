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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v21 = nil
v5 = [1, 2, 3, 4]
v6 = nil
v7 = nil
v8 = nil
v6, v7, *v8 = *v5
v36 = __js_try(:>, [], 3)
if v36
    while __js_try(:<, (v21 = []), 6)
        v21 = (v21 + 1 rescue __num(v21) + 1)
        v26 = 0
        while true
            v47 = nil
            v49 = (v47 == 2)
            if v49
                Object.define_method(:inner) do
                    v61 = nil
                    v64 = (v61 + 10 rescue __js_op(:+, v61, 10))
                    return v64
                    v31 = (v26 || 2)
                    if __js_true(v31)
                    end
                end
                next
            end
            v29 = (v26 < 4)
            break unless v29
            v26 = (v26 + 1 rescue __num(v26) + 1)
        end
        v21 = (v21 + 1 rescue __num(v21) + 1)
    end
end
v118 = (!!__php_true(12) ^ !!__php_true(5))
puts(v118)
v119 = nil
v7, v6 = *v119
v112 = (__php_true(4) || __php_true(5))
puts(v112, v7, v8)
