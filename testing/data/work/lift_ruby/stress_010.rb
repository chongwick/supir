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
def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
def __pairs(object)
    case object
    when Hash then object.to_a
    when nil, Array, String then __values(object).each_with_index.map { |item, index| [index, item] }
    else
        return object.instance_variables.map { |name| [name.to_s.delete_prefix("@"), object.instance_variable_get(name)] } unless object.respond_to?(:each)
        Enumerator.new do |sink|
            index = -1
            object.each { |item| sink.yield(index += 1, item) }
        end
    end
end
v2 = nil
v47 = nil
v4 = [Float::INFINITY, 2, "a"]
v5 = []
while true
    v8 = v5
    puts(v8)
    v38 = nil
    v16 = [1, v38]
    sw_34 = case v16
    when (v47 = 5) then 0
    when (v2 = 2) then 1
    else 2
    end
    while true
        if sw_34 <= 0
        end
        if sw_34 <= 1
            puts("b")
            break
            puts(Float::INFINITY)
            v53 = nil
            puts(v8, v53)
            v32 = nil
            for v22, v23 in __pairs(v32)
                for v25 in __values(v23)
                    v25 = (v16 + 1 rescue __php_op(:+, v16, 1))
                    if __php_true(v5)
                        nxt_21 = true
                        break
                        return
                    end
                end
                if nxt_21
                    nxt_21 = false
                    next
                end
            end
            puts(v47)
        end
        break
    end
    v5 = v4.shift()
    v8 = v5
    while true
        while true
        redo
        v47 = (v47 - 1 rescue __js_op(:-, v47, 1))
        break
        end
        break unless (v47 > 0 rescue __js_op(:>, v47, 0))
    end
    if v8
        v8 = (2 * "a")
    end
    break unless __js_true(v8)
    puts(v5)
end
