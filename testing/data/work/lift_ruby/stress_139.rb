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
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v80 = (!!__php_true(12) ^ !!__php_true(5))
v5 = [1, 2, v80, Float::EPSILON]
v6 = nil
v7 = ""
v8 = Float::EPSILON
while true
    v120 = 12.to_s
    v128 = (v120 - 1 rescue __js_op(:-, v120, 1))
    def run()
        v124 = Array(12)
        v38 = v124
        return v38
    end
    def hot_12(v13 = nil, v14 = nil, *)
        return
        v15 = (v13 + 2 rescue __js_op(:+, v13, 2))
        return v15
    end
    v133 = (v128 > 0 rescue __js_op(:>, v128, 0))
    break unless v133
end
v1 = 1
v6, v1, *v8 = *v5
v7, v6 = *v5
puts(v6, v7, v8)
