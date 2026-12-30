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
def __clean(name)
    clean = name.to_s.scrub("_").tr("^A-Za-z0-9_", "_")
    clean.empty? || clean.match?(/\A[0-9]/) ? "_#{clean}" : clean
end
def __prop_set(object, name, value)
    if Hash === object || (Array === object && Integer === name)
        object[name] = value
    elsif object.respond_to?("#{name}=")
        object.public_send("#{name}=", value)
    elsif !object.frozen?
        object.instance_variable_set(:"@#{__clean(name)}", value)
    end
    value
end
def __store(object, key, value)
    case object
    when nil, true, false, Numeric, Symbol, String then value
    when Array then Integer === key ? value : __prop_set(object, key, value)
    else __prop_set(object, key, value)
    end
rescue *SEQ_TOLERATED
    value
end
v3 = { "k" => nil }
v4 = __copy(v3)
v7 = (((v3 ||= {})["k"] = 2) rescue __store(v3, "k", 2))
v9 = v3["zz"]
v10 = __copy(v9)
puts(v10)
puts("__FILE__")
v22 = nil
v14 = (v22 != nil)
puts(v14)
v58 = (nil != nil)
v59 = (v4 != nil)
v60 = (v58 && v59)
v19 = (!__php_true(v3))
v61 = (v19 != nil)
v17 = (__php_true(v60) && v61)
puts(v17)
puts(v19)
v23 = {}
puts(v23)
v27 = nil
puts(nil)
v31 = nil
while true
    v34 = (v10 - v27 rescue __js_op(:-, v10, v27))
    def gen_41(*)
        v43 = nil
        v45 = nil
        v48 = nil
    end
    break
    v39 = (nil > 0 rescue __js_op(:>, nil, 0))
    break unless v39
end
puts(nil)
