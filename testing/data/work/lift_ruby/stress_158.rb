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
v1 = nil
Object.define_method(:f_2) do |*|
    v1 = 5
    v6 = v3.call()
    return v6
end
v25 = (v1 > 3 rescue __js_op(:>, v1, 3))
if v25
end
v3 = ->(*) do
    while true
        v18 = (0 < 4)
        break unless v18
        v31 = 12
        v31 = (v31 + 1 rescue __num(v31) + 1)
        v93 = v31
        v79 = (12 >> v93 rescue __php_op(:>>, 12, v93))
        v111 = (!!__php_true(v79))
        if v111
            return
        end
        v101 = "yes"
        v101 = (v101 - 1 rescue __num(v101) - 1)
    end
    return v1
end
return
v1 = 0
v8 = f_2()
puts(v1)
